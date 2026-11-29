import { ArrowUpRight, Code2, Terminal } from "lucide-react";
import Navbar from "../layout/Navbar";
import BentoCard from "../ui/BentoCard";
import CircularStamp from "../ui/CircularStamp";
import { portfolioData } from "../../data/portfolioData";

// Automatically loads the first image placed in src/assets/images/
const imageModules = import.meta.glob(
  "../../assets/images/*.{png,jpg,jpeg,webp,avif}",
  { eager: true, import: "default" }
);
const profilePhoto = Object.values(imageModules)[0] || null;

export default function Hero({ onOpenContact }) {
  const { hero, profile } = portfolioData;

  return (
    <BentoCard
      id="top"
      className="bg-gradient-to-br from-[#1b0444] via-[#150236] to-[#0f0129] px-6 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-9"
    >
      {/* Ambient Purple Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#6c14f5]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-16 h-80 w-80 rounded-full bg-[#a518f0]/20 blur-[120px]"
      />

      {/* Top Navigation inside the Hero Card */}
      <Navbar onOpenContact={onOpenContact} />

      {/* Main Split Hero Content */}
      <div className="relative z-10 mx-auto mt-8 grid max-w-7xl items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Copy, CTAs & Key Metrics */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white/85">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profile.role}</span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
            {hero.headlineStart}{" "}
            <span className="relative inline-block font-serif font-normal italic text-[#b94eff]">
              {hero.headlineAccent}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-[#6c14f5] to-[#b94eff]"
              />
            </span>{" "}
            {hero.headlineEnd}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#6c14f5] to-[#a518f0] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6c14f5]/30 transition hover:brightness-110"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white/90 transition hover:border-white/45 hover:bg-white/10"
            >
              <Code2 className="h-4 w-4 text-[#b94eff]" />
              <span>{hero.secondaryLabel}</span>
            </a>
          </div>

          {/* Real Track Record Metrics */}
          {hero.stats && (
            <div className="mt-7 grid max-w-md grid-cols-3 gap-3 border-t border-white/10 pt-5">
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-white/55">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Portrait Frame */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm lg:ml-auto lg:max-w-[400px]">
            {/* Subtle glowing backdrop behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-[26px] bg-gradient-to-br from-[#a518f0]/50 via-[#6c14f5]/20 to-transparent blur-md"
            />

            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[24px] border border-white/15 bg-[#12022e]">
              {profilePhoto ? (
                <>
                  <img
                    src={profilePhoto}
                    alt={`${profile.brandName} — ${profile.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#12022e]/90 via-[#12022e]/40 to-transparent" />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#20064d] to-[#12022e] p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-[#b94eff]">
                    <Terminal className="h-8 w-8" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-white">
                    Your Portrait Here
                  </p>
                  <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-white/60">
                    Drop your photo inside{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#d79eff]">
                      src/assets/images/
                    </code>{" "}
                    and it will appear here automatically.
                  </p>
                </div>
              )}

              {/* Floating stack badge inside portrait frame */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#12022e]/80 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d08cff]">
                    Core Stack
                  </p>
                  <p className="text-xs font-medium text-white">
                    {hero.coreStackShort}
                  </p>
                </div>
                <span className="rounded-full bg-[#6c14f5]/30 px-2.5 py-1 text-[11px] font-semibold text-[#e6c7ff]">
                  JS / ES6+
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Footer Row */}
      <div className="relative z-10 mt-8 flex items-end justify-between gap-4 pt-2 lg:mt-9">
        <CircularStamp
          text="SCROLL DOWN • SCROLL DOWN • "
          icon="down"
          href="#services"
          size={72}
        />

        <p className="text-right text-xs font-medium text-white/70">
          {profile.availability}
          <span className="block text-[11px] text-white/45">
            {profile.location}
          </span>
        </p>
      </div>
    </BentoCard>
  );
}