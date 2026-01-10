const mediaLogos = [
  { name: "Forbes", logo: "Forbes" },
  { name: "Bloomberg", logo: "Bloomberg" },
  { name: "Financial Times", logo: "FT" },
  { name: "The Wall Street Journal", logo: "WSJ" },
  { name: "Reuters", logo: "Reuters" },
  { name: "CNBC", logo: "CNBC" },
];

export function MediaLogos() {
  return (
    <section className="py-12 border-y border-border bg-muted/30">
      <div className="container-tight">
        <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
          As Featured In
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {mediaLogos.map((media) => (
            <div
              key={media.name}
              className="text-2xl font-bold text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors"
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
