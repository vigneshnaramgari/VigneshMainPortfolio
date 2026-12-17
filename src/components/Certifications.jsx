export default function Certifications() {
  const certifications = [
    {
      title: "AWS Certified Cloud Practitioner",
      year: "Apr 2026",
      credentialUrl:
        "https://cp.certmetrics.com/amazon/en/public/verify/credential/88c504844f1c4507bbb87a92af59ff74",
    },
    {
      title: "Oracle Certified Professional: Java SE 17 Developer",
      year: "Feb 2026",
      credentialUrl:
        "https://catalog-education.oracle.com/pls/certview/sharebadge?id=77DF8C4001F4B252F6137F6653EC26DEC306462E4D485F9A1D3E9C0DA7E40E82",
    },
    {
      title: "Web Development Fundamentals — IBM SkillsBuild",
      year: "Jul 2025",
      credentialUrl:
        "https://www.credly.com/badges/4373ad49-e373-47c3-a8e4-e20e58e228f5",
    },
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
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-block text-sm font-medium text-accent underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    View Credential
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
