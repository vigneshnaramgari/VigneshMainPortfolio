import { FiArrowRight } from "react-icons/fi";
import { socials } from "../constants/socials";

export default function Header() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden pb-10 pt-14 sm:pb-12 sm:pt-16"
    >
      <div className="section w-full">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <h1 className="font-heading text-display uppercase leading-[0.9]">
              Vignesh
              <span className="mt-2 block text-accent">Naramgari</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8 lg:mx-0">
              Computer Science (AI &amp; ML) undergraduate engineering full-stack web
              platforms, distributed multi-modal RAG pipelines, and multi-agent AI
              systems.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="btn-primary inline-flex items-center gap-2"
              >
                View Projects
                <FiArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
                Let&apos;s Talk
              </a>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="icon-btn rounded-full"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="rounded-[2rem] border border-border bg-surface/80 p-3 shadow-[0_20px_80px_rgba(17,17,17,0.08)] backdrop-blur">
              <img
                src="/Vignesh_Profile.png"
                alt="Vignesh Naramgari"
                className="h-auto w-[min(72vw,18rem)] rounded-[1.5rem] object-cover sm:w-80 md:w-[22rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
