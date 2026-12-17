import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    title: "BloodLink",
    subtitle: "Blood Bank Management System",
    desc: "A MERN platform for coordinating donors, recipients, and administrators. It manages blood inventory and emergency requests, matches eligible donors to recipients, and supports request approvals through role-based dashboards.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT", "RBAC"],
    github: "https://github.com/vigneshnaramgari/BloodLink---BloodBankManagementSystem",
    live: "https://blood-link-wxmm.onrender.com",
  },
  {
    title: "Smart Task",
    subtitle: "Task & Meeting Management",
    desc: "A multi-user task management platform with recurring tasks, assignments, file attachments, reviews, and task history. JWT authentication and role-based permissions protect the workflows, while Google Calendar integration creates meeting events.",
    tech: ["React", "Node.js", "Express", "SQL Server", "JWT", "Google Calendar API"],
    github: "https://github.com/vigneshnaramgari/SmartTask",
  },
  {
    title: "Harmoney",
    subtitle: "AI Personal Finance Planning",
    desc: "A personal finance app that turns a user's income, expenses, savings target, and risk profile into a monthly plan using Gemini. It also includes a chatbot that answers questions using the user's goals and conversation history.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    github: "https://github.com/vigneshnaramgari/Harmoney",
  },
  {
    title: "Fusion RAG",
    subtitle: "Multimodal Retrieval Platform",
    desc: "A retrieval system for querying text, images, audio, and video together. A background pipeline processes large uploads asynchronously, CLIP embeddings support cross-modal search, and the API streams LLM responses.",
    tech: ["FastAPI", "CLIP", "Celery", "Redis", "Qdrant", "Docker"],
    github: "https://github.com/vigneshnaramgari/FusionRAG",
  },
  {
    title: "MarketPulse AI",
    subtitle: "Multi-Agent Equity Research",
    desc: "An equity research tool that analyzes a company through specialized research, financial, news, bull, bear, and risk agents. It combines their findings into a recommendation and report, with a dashboard for charts and watchlists.",
    tech: ["Python", "LangGraph", "FastAPI", "Groq", "yfinance"],
    github: "https://github.com/vigneshnaramgari/MarketPulseAI",
  },
  {
    title: "CodeSense",
    subtitle: "AI Coding Assistant for VS Code",
    desc: "A local-first VS Code assistant for inline code completion, diagnostics, bug fixing, and chat. It supports multiple OpenAI-compatible providers and uses the code around the cursor to generate fill-in-the-middle completions.",
    tech: ["JavaScript", "VS Code API", "Groq", "Ollama", "LLMs"],
    github: "https://github.com/vigneshnaramgari/CodeSense",
  },
  {
    title: "Loan Default Prediction",
    subtitle: "Machine Learning Risk Analysis",
    desc: "A loan-risk prediction app that applies machine-learning models to applicant data to estimate default risk and help users assess lending decisions.",
    tech: ["Python", "XGBoost", "Random Forest", "Pandas", "Streamlit"],
    github: "https://github.com/vigneshnaramgari/LoanDefaultPredictionSystem",
    live: "https://loandefaultpredictionsystem.streamlit.app/",
  },
  {
    title: "Shopnetic",
    subtitle: "E-Commerce Platform",
    desc: "A responsive online storefront built with PHP and MySQL. It brings product browsing and shopping flows together with administrative controls for managing the commerce experience.",
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    github: "https://github.com/vigneshnaramgari/ShopneticEcommerceWebsite",
  },
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % projects.length);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-14 bg-background pb-20 pt-6 text-foreground md:pb-24 md:pt-8"
    >
      <div className="section">
        <div className="border-b border-border pb-8">
          <p className="section-label">[ 03 ]</p>
          <h2 className="section-heading">Projects</h2>
        </div>

        <div className="mt-16">
          <div className="mb-5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
            <span>Selected work</span>
            <span aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="overflow-hidden">
            <div
              className="project-track flex"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  aria-hidden={index !== activeIndex}
                  className="w-full shrink-0"
                >
                  <div className="flex min-h-[430px] flex-col justify-between rounded-[2rem] border border-border bg-surface/70 p-7 md:min-h-[390px] md:p-12">
                    <div className="max-w-4xl">
                      <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
                        {project.subtitle}
                      </p>
                      <h3 className="mt-4 font-heading text-5xl uppercase leading-none md:text-7xl">
                        {project.title}
                      </h3>
                      <p className="mt-6 max-w-3xl text-base leading-7 text-neutral-600 md:text-lg md:leading-8">
                        {project.desc}
                      </p>
                    </div>

                    <div className="mt-8">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="border border-border px-3 py-2 font-body text-[11px] uppercase tracking-[0.12em]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {(project.github || project.live) && (
                        <div className="mt-7 flex flex-wrap gap-3">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              tabIndex={index === activeIndex ? 0 : -1}
                              className="btn-primary inline-flex items-center gap-2 !px-6 !py-3 !tracking-[0.2em]"
                            >
                              GitHub
                              <FiArrowUpRight aria-hidden="true" />
                            </a>
                          )}
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              tabIndex={index === activeIndex ? 0 : -1}
                              className="btn-secondary inline-flex items-center gap-2 !px-6 !py-3 !tracking-[0.2em]"
                            >
                              Live project
                              <FiArrowUpRight aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" aria-label="Choose a project">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex ? "w-8 bg-accent" : "w-2.5 bg-border hover:bg-neutral-500"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous project"
                className="icon-btn h-11 w-11"
              >
                <FiArrowLeft />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next project"
                className="icon-btn h-11 w-11"
              >
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
