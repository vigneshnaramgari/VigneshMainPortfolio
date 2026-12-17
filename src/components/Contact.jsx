import { emailHref, socials } from "../constants/socials";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-14 bg-background pb-20 pt-6 text-foreground md:pb-24 md:pt-8"
    >
      <div className="section">
        <div className="border-b border-border pb-8">
          <p className="section-label">[ 05 ]</p>
          <h2 className="section-heading">Contact</h2>
        </div>

        <div className="mt-16 rounded-[2rem] border border-border bg-surface/70 p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <h3 className="font-heading text-4xl uppercase leading-[0.95] md:text-5xl">
                Let&apos;s build something meaningful.
              </h3>
              <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
                I&apos;m open to internships, collaborative projects, and full-time roles.
                If you have something exciting in mind, I&apos;d love to hear about it.
              </p>

              <a
                href={emailHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-8 inline-flex"
              >
                Say Hello
              </a>
            </div>

            <div className="rounded-[1.5rem] border border-border bg-background/70 p-6">
              <div className="space-y-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">Email</p>
                  <a
                    href={emailHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 block text-lg text-neutral-700 transition-colors hover:text-accent"
                  >
                    nsaivignesh2005@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">Location</p>
                  <p className="mt-2 text-lg text-neutral-700">Tirupati, Andhra Pradesh, India</p>
                </div>

                <div>
                  <p className="mb-4 text-xs uppercase tracking-[0.35em] text-neutral-500">Connect</p>
                  <div className="flex flex-wrap gap-3">
                    {socials.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={item.label}
                          className="icon-btn rounded-full"
                        >
                          <Icon size={16} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-8 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vignesh Naramgari</p>
        </div>
      </div>
    </section>
  );
}
