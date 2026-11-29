import { ExternalLink, Activity, ArrowUpRight } from "lucide-react";
import BentoCard from "../ui/BentoCard";
import Badge from "../ui/Badge";
import { portfolioData } from "../../data/portfolioData";

function GitHubIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export default function Projects({ onOpenContact }) {
  const { projects, profile } = portfolioData;
  const githubProfile = profile.socials.find((s) => s.label === "GitHub")?.href;

  return (
    <section
      id="projects"
      aria-label="Live deployed projects"
      className="grid gap-4 md:grid-cols-2"
    >
      {projects.map((project, index) => {
        // Checkerboard rhythm in 2x2 grid: Light / Dark on row 1, Dark / Light on row 2
        const isLight = index % 4 === 0 || index % 4 === 3;

        return (
          <BentoCard
            key={project.id}
            as="article"
            className={`flex flex-col justify-between p-6 sm:p-8 ${
              isLight
                ? "border-[#18033c]/10 bg-gradient-to-br from-[#ece6f8] via-[#f2eefb] to-[#e4dcf5] text-[#150533]"
                : "bg-gradient-to-br from-[#18033c] via-[#140233] to-[#0f0127] text-white"
            }`}
          >
            {/* Subtle decorative contour glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[95px] ${
                isLight ? "bg-[#a518f0]/15" : "bg-[#6c14f5]/25"
              }`}
            />

            <div className="relative z-10 flex flex-1 flex-col">
              {/* Header: Kicker & Metric */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    isLight ? "text-[#5a22b8]" : "text-[#c987ff]"
                  }`}
                >
                  {project.kicker}
                </span>
                {project.metrics && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      isLight
                        ? "bg-[#18033c]/8 text-[#18033c]/85"
                        : "bg-white/10 text-white/85"
                    }`}
                  >
                    <Activity className="h-3 w-3" />
                    {project.metrics}
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h2>

              {/* Clickable Compact Glossy Preview */}
              <a
                href={project.liveUrl || project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 block overflow-hidden rounded-2xl border border-white/15 bg-[#090214] shadow-xl transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-[#120429] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="truncate rounded bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/65 transition group-hover:text-white">
                    {project.endpointPath || `${project.id}.app`}
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 text-white/40 transition group-hover:text-[#b94eff]" />
                </div>

                <div className="relative flex aspect-[16/7.5] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#120329] via-[#1c0542] to-[#080114] p-4 sm:p-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-gradient-to-br from-[#a518f0] via-[#6c14f5] to-transparent opacity-70 blur-xl transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="truncate rounded-md border border-white/15 bg-black/40 px-2.5 py-0.5 font-mono text-[11px] text-[#d69eff] backdrop-blur-md">
                      https://{project.endpointPath}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      Live
                    </span>
                  </div>

                  <div className="relative z-10 rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-white/85 backdrop-blur-md">
                    <p className="truncate text-[#c084fc]">
                      // {project.title} — Click to launch live app
                    </p>
                    <p className="truncate text-emerald-300">
                      status: &quot;{project.metrics}&quot;
                    </p>
                  </div>
                </div>
              </a>

              {/* Description */}
              <p
                className={`mt-5 text-sm leading-relaxed ${
                  isLight ? "text-[#150533]/80" : "text-white/75"
                }`}
              >
                {project.description}
              </p>

              {/* Tech Stack Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant={isLight ? "light" : "dark"}>
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Links Pinned to Bottom */}
            <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5 pt-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                    isLight
                      ? "bg-[#18033c] text-white hover:bg-[#5611cf]"
                      : "bg-gradient-to-r from-[#6c14f5] to-[#a518f0] text-white hover:brightness-110"
                  }`}
                >
                  <span>Live App</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                    isLight
                      ? "bg-[#18033c] text-white hover:bg-[#5611cf]"
                      : "bg-gradient-to-r from-[#6c14f5] to-[#a518f0] text-white hover:brightness-110"
                  }`}
                >
                  <span>Discuss Similar Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}

              {(project.repoUrl || githubProfile) && (
                <a
                  href={project.repoUrl || githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                    isLight
                      ? "border-[#18033c]/25 text-[#18033c] hover:border-[#18033c] hover:bg-[#18033c]/5"
                      : "border-white/25 text-white/90 hover:border-white/50 hover:bg-white/10"
                  }`}
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>{project.repoUrl ? "GitHub" : "Profile"}</span>
                </a>
              )}
            </div>
          </BentoCard>
        );
      })}
    </section>
  );
}