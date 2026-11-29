import { useState } from "react";
import {
  Layout,
  Server,
  MonitorSmartphone,
  Database,
  Sparkles,
} from "lucide-react";
import BentoCard from "../ui/BentoCard";
import { portfolioData } from "../../data/portfolioData";

const layerIcons = {
  frontend: Layout,
  backend: Server,
  platforms: MonitorSmartphone,
  databases: Database,
};

const filterOptions = [
  { id: "all", label: "All Layers" },
  { id: "frontend", label: "Frontend & UI" },
  { id: "backend", label: "Backend & APIs" },
  { id: "platforms", label: "Desktop & Mobile" },
  { id: "databases", label: "DBMS & Edge" },
];

export default function TechEcosystem() {
  const { techEcosystem } = portfolioData;
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleLayers =
    activeFilter === "all"
      ? techEcosystem
      : techEcosystem.filter((layer) => layer.id === activeFilter);

  const getGridSpan = (index, total) => {
    if (total === 1) return "lg:col-span-12";
    // Asymmetric 7 / 5 / 5 / 7 bento rhythm
    return index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";
  };

  return (
    <section
      id="tech"
      aria-label="Technical ecosystem"
      className="space-y-4"
    >
      {/* Top Interactive Filter Bar */}
      <BentoCard
        as="div"
        className="bg-gradient-to-br from-[#18033c] via-[#130230] to-[#0d0122] px-6 py-7 sm:px-10 sm:py-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#a518f0]/20 blur-[90px]"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c987ff]">
              <Sparkles className="h-3.5 w-3.5" />
              From Database Schema to User Interface
            </span>
            <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Technical{" "}
              <span className="relative inline-block font-serif font-normal italic text-[#b94eff]">
                ecosystem
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#6c14f5] to-[#b94eff]"
                />
              </span>
            </h2>
          </div>

          {/* Interactive Layer Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter technology layers"
            className="flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#6c14f5] to-[#a518f0] text-white shadow-md shadow-[#6c14f5]/30"
                      : "border border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </BentoCard>

      {/* Asymmetric Bento Tiles */}
      <div className="grid gap-4 lg:grid-cols-12">
        {visibleLayers.map((layer, index) => {
          const Icon = layerIcons[layer.id] || Layout;
          const isLight = layer.theme === "light";
          const isViolet = layer.theme === "violet";
          const spanClass = getGridSpan(index, visibleLayers.length);

          const cardThemeClass = isLight
            ? "border-[#18033c]/10 bg-gradient-to-br from-[#ece6f8] via-[#f2eefb] to-[#e4dcf5] text-[#150533]"
            : isViolet
            ? "bg-gradient-to-br from-[#5b11d4] via-[#7416ef] to-[#a117ee] text-white"
            : layer.theme === "dark-alt"
            ? "bg-gradient-to-br from-[#150333] via-[#1c0545] to-[#0f0127] text-white"
            : "bg-gradient-to-br from-[#1b0444] via-[#150236] to-[#0e0126] text-white";

          return (
            <BentoCard
              key={layer.id}
              as="article"
              className={`flex flex-col justify-between p-7 sm:p-8 ${spanClass} ${cardThemeClass}`}
            >
              {/* Subtle Ambient Highlight */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl ${
                  isLight
                    ? "bg-[#a518f0]/15"
                    : isViolet
                    ? "bg-white/15"
                    : "bg-[#6c14f5]/25"
                }`}
              />

              <div className="relative z-10">
                {/* Layer Header + Proficiency Indicator */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
                        isLight
                          ? "border-[#18033c]/15 bg-[#18033c]/5 text-[#6c14f5]"
                          : "border-white/20 bg-white/10 text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span
                        className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          isLight ? "text-[#5a22b8]" : "text-white/70"
                        }`}
                      >
                        {layer.tag}
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                        {layer.layer}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                      isLight
                        ? "border-[#18033c]/15 bg-white/70 text-[#5a22b8]"
                        : "border-white/20 bg-black/20 text-white"
                    }`}
                  >
                    {layer.proficiency}%
                  </span>
                </div>

                {/* Thin Sleek Proficiency Bar */}
                <div
                  className={`mt-4 h-1.5 w-full overflow-hidden rounded-full ${
                    isLight ? "bg-[#18033c]/10" : "bg-white/15"
                  }`}
                >
                  <div
                    className={`h-full rounded-full ${
                      isLight
                        ? "bg-gradient-to-r from-[#6c14f5] to-[#a518f0]"
                        : isViolet
                        ? "bg-white"
                        : "bg-gradient-to-r from-[#8b3dff] to-[#d975ff]"
                    }`}
                    style={{ width: `${layer.proficiency}%` }}
                  />
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isLight ? "text-[#150533]/80" : "text-white/80"
                  }`}
                >
                  {layer.summary}
                </p>
              </div>

              {/* Dual-Line Tech Sub-Tiles */}
              <div className="relative z-10 mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {layer.items.map((tech) => (
                  <div
                    key={tech.name}
                    className={`rounded-2xl border px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 ${
                      isLight
                        ? "border-[#18033c]/12 bg-white/70 hover:border-[#6c14f5]/45"
                        : isViolet
                        ? "border-white/20 bg-black/20 hover:border-white/45 hover:bg-black/30"
                        : "border-white/12 bg-white/[0.04] hover:border-[#a518f0]/60 hover:bg-white/[0.08]"
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold sm:text-sm ${
                        isLight ? "text-[#150533]" : "text-white"
                      }`}
                    >
                      {tech.name}
                    </p>
                    <p
                      className={`mt-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        isLight ? "text-[#5a22b8]/80" : "text-white/60"
                      }`}
                    >
                      {tech.detail}
                    </p>
                  </div>
                ))}
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}