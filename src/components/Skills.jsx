export default function Skills() {
  const skills = [
    {
      title: "Languages",
      items: ["C / C++", "Python", "Java", "JavaScript"],
    },
    {
      title: "Frameworks",
      items: ["React.js", "Node.js", "Express.js", "FastAPI", "LangGraph"],
    },
    {
      title: "Web Technologies",
      items: [
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "REST APIs",
        "JWT",
      ],
    },
    {
      title: "AI / LLM",
      items: ["LangChain", "RAG", "Vector Search", "Prompt Engineering", "CLIP"],
    },
    {
      title: "Cloud",
      items: ["AWS EC2", "S3", "IAM", "RDS", "CloudWatch"],
    },
    {
      title: "Databases",
      items: ["MongoDB", "SQL Server"],
    },
    {
      title: "Fundamentals",
      items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
    },
  ];

  return (
    <section
      id="skills"
      className="scroll-mt-14 bg-background pb-20 pt-6 text-foreground md:pb-24 md:pt-8"
    >
      <div className="section">

        <div className="border-b border-border pb-8">

          <p className="section-label">
            [ 02 ]
          </p>

          <h2 className="section-heading">
            Skills
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-l border-border mt-16">

          {skills.map((skill) => (
            <div
              key={skill.title}
              className="group border-r border-b border-border p-8 min-h-[280px] hover:bg-black hover:text-white transition-all duration-300"
            >
              <p className="font-body text-xs uppercase tracking-[0.35em] text-neutral-500 group-hover:text-neutral-400 mb-6 transition-colors">
                {skill.title}
              </p>

              <ul className="space-y-3">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="font-heading text-3xl uppercase leading-none"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
