import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", id: "top" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Certifications", id: "certifications" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
        <nav className="section flex h-14 items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo("top")}
            className="font-mono text-base md:text-lg font-medium tracking-tight hover:text-accent transition-colors"
          >
            {"<VIGNESH/>"}
          </button>

          <ul className="hidden lg:flex items-center gap-8">
            {links.slice(1).map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`font-body text-[11px] uppercase tracking-[0.3em] transition-colors ${
                    active === link.id
                      ? "text-foreground"
                      : "text-neutral-400 hover:text-foreground"
                  }`}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden w-9 h-9 flex items-center justify-center border border-border"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        <div
          className="h-px bg-accent origin-left transition-[transform] duration-100"
          style={{ transform: `scaleX(${progress / 100})` }}
          aria-hidden="true"
        />
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-background border-l border-border p-6 pt-20">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`text-left py-4 border-b border-border font-heading text-4xl uppercase transition-colors ${
                    active === link.id ? "text-accent" : "text-neutral-400"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
