import { Code2, Server } from "lucide-react";
import BentoCard from "../ui/BentoCard";
import Badge from "../ui/Badge";
import { portfolioData } from "../../data/portfolioData";

export default function Services() {
  const { services } = portfolioData;

  return (
    <section
      id="services"
      aria-label="Engineering capabilities"
      className="grid gap-4 md:grid-cols-2"
    >
      {services.map((service, index) => {
        const isViolet = service.variant === "violet";
        const Icon = index === 0 ? Code2 : Server;

        return (
          <BentoCard
            key={service.id}
            as="article"
            className={`flex flex-col justify-between p-7 sm:p-9 ${
              isViolet
                ? "bg-gradient-to-br from-[#5611cf] via-[#6814ec] to-[#7d22f5]"
                : "bg-gradient-to-br from-[#6d12c7] via-[#8916de] to-[#a317ef]"
            }`}
          >
            {/* Subtle corner highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none -right-12 -top-12 absolute h-44 w-44 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
                  {service.title}
                </h2>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                {service.description}
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap gap-2 pt-2">
              {service.tags.map((tag) => (
                <Badge key={tag} variant="dark">
                  {tag}
                </Badge>
              ))}
            </div>
          </BentoCard>
        );
      })}
    </section>
  );
}