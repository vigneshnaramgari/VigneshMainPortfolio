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
    let frame;
    const updateActive = () => {
      frame = undefined;
      const marker = window.scrollY + 80;
      let current = "top";

      links.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) {
          current = id;
        }
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = "contact";
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame === undefined) {
        frame = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }
    };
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
    setActive(id);
    setOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
        <nav className="section flex h-14 items-center justify-between">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollTo("top");
            }}
            className="font-mono text-base md:text-lg font-medium tracking-tight hover:text-accent transition-colors"
          >
            {"<VIGNESH/>"}
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {links.slice(1).map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo(link.id);
                  }}
                  className={`font-body text-[11px] uppercase tracking-[0.3em] transition-colors ${
                    active === link.id
                      ? "text-foreground"
                      : "text-neutral-400 hover:text-foreground"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="lg:hidden w-9 h-9 flex items-center justify-center border border-border"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        <div
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent transition-[transform] duration-100"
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
          <div
            id="mobile-navigation"
            className="absolute right-0 top-0 h-full w-full max-w-sm bg-background border-l border-border p-6 pt-20"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo(link.id);
                  }}
                  className={`text-left py-4 border-b border-border font-heading text-4xl uppercase transition-colors ${
                    active === link.id ? "text-accent" : "text-neutral-400"
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
