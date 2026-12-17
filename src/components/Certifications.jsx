export default function Certifications() {
  const certifications = [
    { title: "AWS Certified Cloud Practitioner", year: "Apr 2026" },
    { title: "IBM SkillsBuild — Web Development Fundamentals", year: "2025" },
    { title: "Guidewire DEVTrails - Hackathon", year: "2026" },
  ];

  return (
    <section
      id="certifications"
      className="scroll-mt-14 bg-background pb-20 pt-6 text-foreground md:pb-24 md:pt-8"
    >
      <div className="section">
        <div className="border-b border-border pb-8">
          <p className="section-label">[ 04 ]</p>
          <h2 className="section-heading">Certifications</h2>
        </div>

        <div className="mt-16 rounded-[2rem] border border-border bg-surface/70 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
            Selected highlights
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {certifications.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.25rem] border border-border bg-background/70 p-6"
              >
                <p className="font-mono text-sm text-accent">{item.year}</p>
                <h3 className="mt-3 font-heading text-2xl uppercase leading-tight">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
