import {
  Globe,
  Building2,
  Landmark,
  MapPin,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import BentoCard from "../ui/BentoCard";
import { portfolioData } from "../../data/portfolioData";

const iconsByRole = {
  "secure-exchange": Globe,
  "tnl-solutions": Building2,
  "public-private-sector": Landmark,
};

export default function Experience() {
  const { workExperience } = portfolioData;
  const [firstRole, secondRole, thirdRole] = workExperience;

  return (
    <section
      id="experience"
      aria-label="Past work experiences"
      className="space-y-4"
    >
      {/* Section Intro Header Card */}
      <BentoCard
        as="div"
        className="border-[#18033c]/10 bg-gradient-to-r from-[#e5dcf6] via-[#ece6f8] to-[#f4f1fc] px-6 py-8 text-[#150533] sm:px-10 sm:py-10"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5a22b8]">
              Proven History • Canada &amp; Morocco
            </span>
            <h2 className="mt-1.5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Professional{" "}
              <span className="relative inline-block font-serif font-normal italic text-[#6c14f5]">
                journey
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#6c14f5] to-[#a518f0]"
                />
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#150533]/75">
            Bridging high-security Canadian enterprise frameworks and top-tier
            Moroccan telecom &amp; public-sector architectures.
          </p>
        </div>
      </BentoCard>

      {/* Asymmetric Bento Grid for the 3 Work Experiences */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Card 1: Secure Exchange (7 cols - Deep Indigo) */}
        {firstRole && (
          <WorkCard
            item={firstRole}
            className="lg:col-span-7 bg-gradient-to-br from-[#1b0444] via-[#150236] to-[#0f0129] text-white"
          />
        )}

        {/* Card 2: TNL Solutions (5 cols - Vibrant Violet) */}
        {secondRole && (
          <WorkCard
            item={secondRole}
            className="lg:col-span-5 bg-gradient-to-br from-[#5d11d6] via-[#7416ef] to-[#9b17ed] text-white"
          />
        )}

        {/* Card 3: Public & Private Sector Integrations (12 cols - Soft Lavender) */}
        {thirdRole && (
          <BentoCard
            as="article"
            className="lg:col-span-12 border-[#18033c]/10 bg-gradient-to-br from-[#ece6f8] via-[#f2eefb] to-[#e4dcf5] p-7 text-[#150533] sm:p-9"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#18033c]/15 bg-[#18033c]/5 text-[#6c14f5]">
                    <Landmark className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5a22b8]">
                      {thirdRole.sector}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                      {thirdRole.role}
                    </h3>
                  </div>
                </div>

                <p className="mt-2 text-sm font-semibold text-[#6c14f5]">
                  {thirdRole.company}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#150533]/65">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#18033c]/15 bg-white/60 px-3 py-1 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-[#6c14f5]" />
                    {thirdRole.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-[#6c14f5]" />
                    {thirdRole.location}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#150533]/80">
                  {thirdRole.description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
                {thirdRole.highlights.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex flex-col justify-between rounded-2xl border border-[#18033c]/12 bg-white/65 p-4 shadow-xs transition hover:border-[#6c14f5]/40"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#6c14f5]" />
                    <p className="mt-3 text-xs font-medium leading-relaxed text-[#150533]/85">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        )}
      </div>
    </section>
  );
}

function WorkCard({ item, className = "" }) {
  const Icon = iconsByRole[item.id] || Globe;

  return (
    <BentoCard
      as="article"
      className={`flex flex-col justify-between p-7 sm:p-9 ${className}`}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative z-10">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                {item.sector}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {item.role}
              </h3>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white">
            {item.current && (
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            )}
            <Calendar className="h-3 w-3 opacity-80" />
            {item.period}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-semibold text-[#e6c7ff]">{item.company}</span>
          <span className="text-white/35">•</span>
          <span className="inline-flex items-center gap-1 text-white/75">
            <MapPin className="h-3.5 w-3.5" />
            {item.location}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-white/85">
          {item.description}
        </p>
      </div>

      {/* Accomplishment Sub-Tiles */}
      <ul className="relative z-10 mt-6 space-y-2.5 border-t border-white/15 pt-5">
        {item.highlights.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-black/20 px-3.5 py-2.5 text-xs leading-relaxed text-white/90"
          >
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}