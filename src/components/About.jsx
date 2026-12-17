export default function About() {
  const highlights = [
    { title: "B.Tech", subtitle: "CSE (AI & ML)", desc: "SRM University AP | CGPA 7.85" },
    { title: "Internship", subtitle: "IBM SkillsBuild", desc: "Full Stack Development" },
    { title: "Focus", subtitle: "Full-Stack & AI", desc: "RAG, agents, and scalable web apps" },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-14 bg-background pb-20 pt-6 text-foreground md:pb-24 md:pt-8"
    >
      <div className="section">
        <div className="rounded-[2rem] border border-border bg-surface/70 p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="section-label">[ 01 ]</p>
              <h2 className="mt-3 font-heading text-[3.2rem] uppercase leading-none md:text-[4.5rem]">
                About
              </h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
                  I&apos;m a Computer Science (AI-ML) undergrad engineering full-stack
                  applications and applied AI systems—from distributed multi-modal RAG
                  pipelines and LangGraph agents to secure React, Node.js, and FastAPI
                  backends.
                </p>

            </div>

            <div className="rounded-[1.5rem] border border-border bg-background/60 p-6 md:p-8">
              <div className="grid gap-4 md:grid-cols-3">
                {highlights.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-border bg-surface p-4">
                    <p className="font-heading text-2xl uppercase leading-none">{item.title}</p>
                    <p className="mt-3 text-sm uppercase tracking-[0.25em] text-neutral-500">
                      {item.subtitle}
                    </p>
                    <p className="mt-2 text-sm text-neutral-600">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
                  Currently exploring
                </p>
                <p className="mt-3 text-base leading-7 text-neutral-600">
                  Building multimodal RAG systems, multi-agent AI applications,
                  secure full-stack platforms, and cloud-deployable solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
