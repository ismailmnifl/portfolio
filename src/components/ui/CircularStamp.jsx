import { useId } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function CircularStamp({
  text = "SCROLL DOWN • SCROLL DOWN • ",
  icon = "down",
  href,
  onClick,
  size = 76,
  className = "",
}) {
  const pathId = useId();
  const Icon = icon === "up-right" ? ArrowUpRight : ArrowDown;

  const content = (
    <div
      className={`group relative inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#a518f0] hover:bg-[#a518f0]/15 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="animate-spin-slow h-full w-full p-1 text-white/75 group-hover:text-white"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text className="fill-current text-[10.5px] font-semibold uppercase tracking-[0.2em]">
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-white/90 transition-transform duration-300 group-hover:translate-y-0.5">
        <Icon className="h-4 w-4" />
      </span>
    </div>
  );

  if (href) {
    return (
      <a href={href} aria-label={text} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={text}
      className="inline-block cursor-pointer"
    >
      {content}
    </button>
  );
}