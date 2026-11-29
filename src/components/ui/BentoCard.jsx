export default function BentoCard({
  children,
  className = "",
  as: Component = "section",
  id,
}) {
  return (
    <Component
      id={id}
      className={`relative overflow-hidden rounded-[28px] border border-white/10 transition-colors duration-300 ${className}`}
    >
      {children}
    </Component>
  );
}