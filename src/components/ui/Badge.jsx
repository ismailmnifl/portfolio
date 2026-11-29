export default function Badge({ children, variant = "dark", className = "" }) {
  const variants = {
    dark: "border-white/25 bg-white/5 text-white/90 hover:border-white/50",
    light:
      "border-[#18033c]/25 bg-[#18033c]/5 text-[#18033c] hover:border-[#18033c]/60",
    accent:
      "border-[#a518f0]/40 bg-[#a518f0]/15 text-[#e6c7ff]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-medium tracking-wide transition-colors duration-200 ${
        variants[variant] || variants.dark
      } ${className}`}
    >
      {children}
    </span>
  );
}