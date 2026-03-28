const mediaLogos = [
  { name: "Forbes", logo: "Forbes", style: "italic font-serif" },
  { name: "Bloomberg", logo: "Bloomberg", style: "font-sans tracking-tight" },
  { name: "Financial Times", logo: "FT", style: "font-serif tracking-widest" },
  { name: "The Wall Street Journal", logo: "WSJ", style: "font-serif font-black" },
  { name: "Reuters", logo: "Reuters", style: "font-sans tracking-wide" },
  { name: "CNBC", logo: "CNBC", style: "font-sans font-black tracking-wider" },
];

export function MediaLogos() {
  return (
    <section className="py-10 border-y border-border/50 bg-muted/20">
      <div className="container-tight">
        <p className="text-center text-xs text-muted-foreground mb-8 uppercase tracking-[0.2em] font-medium">
          As Featured In
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
          {mediaLogos.map((media) => (
            <div
              key={media.name}
              className={`text-2xl md:text-3xl text-muted-foreground/30 hover:text-muted-foreground/70 transition-all duration-500 cursor-default select-none ${media.style}`}
              title={media.name}
            >
              {media.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
