import type { CountryCode } from "@/lib/deck-country";

/** Inline SVG flags (emoji flags don't render on Windows). */
export function FlagIcon({
  code,
  label,
  className = "h-3.5 w-5",
}: {
  code: CountryCode;
  label: string;
  className?: string;
}) {
  const common = {
    className: `${className} shrink-0 rounded-[2px] ring-1 ring-black/15`,
    role: "img" as const,
    "aria-label": label,
  };
  if (code === "JP") {
    return (
      <svg viewBox="0 0 30 20" {...common}>
        <title>{label}</title>
        <rect width="30" height="20" fill="#fff" />
        <circle cx="15" cy="10" r="6" fill="#bc002d" />
      </svg>
    );
  }
  if (code === "CA") {
    return (
      <svg viewBox="0 0 40 20" {...common}>
        <title>{label}</title>
        <rect width="40" height="20" fill="#fff" />
        <rect width="10" height="20" fill="#d52b1e" />
        <rect x="30" width="10" height="20" fill="#d52b1e" />
        <path
          d="M20 17.5v-3.6l-3.6.7.7-1.9-2.5-2.1 1-.5-.6-3 2.2.6.8-1.6 1.2 2.2.9-5 .8 5 1.2-2.2.8 1.6 2.2-.6-.6 3 1 .5-2.5 2.1.7 1.9-3.6-.7v3.6z"
          fill="#d52b1e"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 38 20" {...common}>
      <title>{label}</title>
      <rect width="38" height="20" fill="#fff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} y={i * 2 * (20 / 13)} width="38" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="16" height="10.8" fill="#3c3b6e" />
    </svg>
  );
}
