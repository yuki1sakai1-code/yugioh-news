/** Slim Egyptian image band shown at the top of secondary pages. */
export function PageBanner({
  src,
  alt = "",
  position = "center 40%",
}: {
  src: string;
  alt?: string;
  position?: string;
}) {
  return (
    <div className="relative mb-8 h-32 overflow-hidden border border-gold/40 sm:h-44">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)]/85 via-[var(--bg)]/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold via-cyan to-transparent" />
      <div className="absolute left-3 top-3 font-mono text-[10px] tracking-[0.3em] text-gold-bright/90">
        ◆ DUEL CHRONICLE
      </div>
    </div>
  );
}
